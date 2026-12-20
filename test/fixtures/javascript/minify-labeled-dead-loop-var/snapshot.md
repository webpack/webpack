## tokenizes: tokens

```
name[0,5] :[5,6] while[6,11] ([11,12] false[12,17] )[17,18] {[18,19] var[19,22] name[23,24] =[24,25] num[25,26] }[26,27] name[27,34] .[34,35] name[35,38] ([38,39] name[39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: LabeledStatement[0,27]
    label: Identifier[0,5] name="outer"
    body: WhileStatement[6,27]
      test: Literal[12,17] value=false raw="false"
      body: BlockStatement[18,27]
        body: VariableDeclaration[19,26] kind="var"
          declarations: VariableDeclarator[23,26]
            id: Identifier[23,24] name="x"
            init: Literal[25,26] value=1 raw="1"
  body[1]: ExpressionStatement[27,42]
    expression: CallExpression[27,41]
      callee: MemberExpression[27,38]
        object: Identifier[27,34] name="console"
        property: Identifier[35,38] name="log"
      arguments: Identifier[39,40] name="x"
```

## prints {"mode":"beautify"}: code

```
outer: while (false) {
  var x = 1;
}
console.log(x);
```

## prints {"mode":"minify"}: code

```
outer:while(false){var x=1}console.log(x);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;console.log(x);
```

## prints {"mode":"copy"}: code

```
outer:while(false){var x=1}console.log(x);

```
