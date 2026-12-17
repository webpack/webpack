## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] delete[12,18] ([19,20] function[20,28] ([29,30] )[30,31] {[32,33] name[35,42] .[42,43] name[43,46] ([46,47] string[47,60|48,59]="side effect" )[60,61] ;[61,62] return[64,70] num[71,72] ;[72,73] }[74,75] )[75,76] ([76,77] )[77,78] )[78,79] ;[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExpressionStatement[0,80]
    expression: CallExpression[0,79]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[12,78] prefix operator="delete"
        argument: CallExpression[19,78]
          callee: FunctionExpression[20,75]
            body: BlockStatement[32,75]
              body[0]: ExpressionStatement[35,62]
                expression: CallExpression[35,61]
                  callee: MemberExpression[35,46]
                    object: Identifier[35,42] name="console"
                    property: Identifier[43,46] name="log"
                  arguments: Literal[47,60] value="side effect" raw="\"side effect\""
              body[1]: ReturnStatement[64,73]
                argument: Literal[71,72] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
console.log(
  delete function () {
    console.log("side effect");
    return 7;
  }()
);
```

## prints {"mode":"minify"}: code

```
console.log(delete function(){console.log("side effect");return 7}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log((console.log("side effect"),!0));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log((console.log("side effect"),!0));
```

## prints {"mode":"copy"}: code

```
console.log(delete (function () {
	console.log("side effect");
	return 7;
})());

```
