## tokenizes: tokens

```
if[0,2] ([2,3] ([3,4] ++/--[4,6] name[6,13] ,[13,14] false[14,19] )[19,20] )[20,21] {[21,22] if[22,24] ([24,25] name[25,32] )[32,33] var[33,36] name[37,43] =[43,44] name[44,47] ([47,48] )[48,49] }[49,50] name[50,57] .[57,58] name[58,61] ([61,62] typeof[62,68] name[69,75] ,[75,76] name[76,82] .[82,83] name[83,87] ([87,88] string[88,91|89,90]="|" )[91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: IfStatement[0,50]
    test: SequenceExpression[4,19]
      expressions[0]: UpdateExpression[4,13] prefix operator="--"
        argument: Identifier[6,13] name="counter"
      expressions[1]: Literal[14,19] value=false raw="false"
    consequent: BlockStatement[21,50]
      body: IfStatement[22,49]
        test: Identifier[25,32] name="counter"
        consequent: VariableDeclaration[33,49] kind="var"
          declarations: VariableDeclarator[37,49]
            id: Identifier[37,43] name="ignore"
            init: CallExpression[44,49]
              callee: Identifier[44,47] name="bad"
  body[1]: ExpressionStatement[50,94]
    expression: CallExpression[50,93]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments[0]: UnaryExpression[62,75] prefix operator="typeof"
        argument: Identifier[69,75] name="ignore"
      arguments[1]: CallExpression[76,92]
        callee: MemberExpression[76,87]
          object: Identifier[76,82] name="events"
          property: Identifier[83,87] name="join"
        arguments: Literal[88,91] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
if (--counter, false) {
  if (counter) var ignore = bad();
}
console.log(typeof ignore, events.join("|"));
```

## prints {"mode":"minify"}: code

```
if(--counter,false){if(counter)var ignore=bad()}console.log(typeof ignore,events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
if(--counter,0)var ignore;console.log(typeof ignore,events.join(`|`));
```

## prints {"mode":"copy"}: code

```
if((--counter,false)){if(counter)var ignore=bad()}console.log(typeof ignore,events.join("|"));

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
if(--counter,0)var ignore;console.log(typeof ignore,events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":false}: code

```
if(--counter,0)var ignore;console.log("undefined",events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
if(--counter,0)var e;console.log("undefined",events.join("|"));
```
