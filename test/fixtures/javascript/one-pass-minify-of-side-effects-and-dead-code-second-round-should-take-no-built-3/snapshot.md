## tokenizes: tokens

```
this[0,4] .[4,5] name[5,13] =[13,14] function[14,22] ([22,23] )[23,24] {[24,25] return[25,31] string[31,34|32,33]="f" }[34,35] ;[35,36] name[36,43] .[43,44] name[44,47] ([47,48] name[48,56] ([56,57] num[57,58] )[58,59] )[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,35] operator="="
      left: MemberExpression[0,13]
        object: ThisExpression[0,4]
        property: Identifier[5,13] name="isFinite"
      right: FunctionExpression[14,35]
        body: BlockStatement[24,35]
          body: ReturnStatement[25,34]
            argument: Literal[31,34] value="f" raw="\"f\""
  body[1]: ExpressionStatement[36,60]
    expression: CallExpression[36,60]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments: CallExpression[48,59]
        callee: Identifier[48,56] name="isFinite"
        arguments: Literal[57,58] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
this.isFinite =
  function() {
    return "f";
  };
console.log(isFinite(1));
```

## prints {"mode":"minify"}: code

```
this.isFinite=function(){return"f"};console.log(isFinite(1));
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
this.isFinite=function(){return"f"},console.log(isFinite(1));
```

## prints {"mode":"copy"}: code

```
this.isFinite=function(){return"f"};console.log(isFinite(1))
```
