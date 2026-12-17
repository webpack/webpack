## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- const[78,83] name[84,91] =[92,93] num[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] name[109,116] )[116,117] ;[117,118] name[119,123] ([123,124] string[124,146|125,145]="console.log(spelled)" )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="script"
  body[0]: VariableDeclaration[78,96] kind="const"
    declarations: VariableDeclarator[84,95]
      id: Identifier[84,91] name="spelled"
      init: Literal[94,95] value=1 raw="1"
  body[1]: ExpressionStatement[97,118]
    expression: CallExpression[97,117]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: Identifier[109,116] name="spelled"
  body[2]: ExpressionStatement[119,148]
    expression: CallExpression[119,147]
      callee: Identifier[119,123] name="eval"
      arguments: Literal[124,146] value="console.log(spelled)" raw="\"console.log(spelled)\""
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
const spelled=1;console.log(spelled),eval("console.log(spelled)");
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":{"eval":true},"toplevel":true,"module":false}: code

```
const l=1;console.log(l),eval("console.log(spelled)");
```
