## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,87] =[88,89] num[90,91] ;[91,92] name[93,100] .[100,101] name[101,104] ([104,105] ([105,106] num[106,107] ,[107,108] name[109,113] )[113,114] ([114,115] string[115,122|116,121]="value" )[122,123] )[123,124] ;[124,125] name[126,131] =[132,133] num[134,135] ;[135,136] name[137,144] .[144,145] name[145,148] ([148,149] ([149,150] num[150,151] ,[151,152] name[153,157] )[157,158] ([158,159] string[159,166|160,165]="value" )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="script"
  body[0]: VariableDeclaration[78,92] kind="var"
    declarations: VariableDeclarator[82,91]
      id: Identifier[82,87] name="value"
      init: Literal[90,91] value=1 raw="1"
  body[1]: ExpressionStatement[93,125]
    expression: CallExpression[93,124]
      callee: MemberExpression[93,104]
        object: Identifier[93,100] name="console"
        property: Identifier[101,104] name="log"
      arguments: CallExpression[105,123]
        callee: SequenceExpression[106,113]
          expressions[0]: Literal[106,107] value=0 raw="0"
          expressions[1]: Identifier[109,113] name="eval"
        arguments: Literal[115,122] value="value" raw="\"value\""
  body[2]: ExpressionStatement[126,136]
    expression: AssignmentExpression[126,135] operator="="
      left: Identifier[126,131] name="value"
      right: Literal[134,135] value=2 raw="2"
  body[3]: ExpressionStatement[137,169]
    expression: CallExpression[137,168]
      callee: MemberExpression[137,148]
        object: Identifier[137,144] name="console"
        property: Identifier[145,148] name="log"
      arguments: CallExpression[149,167]
        callee: SequenceExpression[150,157]
          expressions[0]: Literal[150,151] value=0 raw="0"
          expressions[1]: Identifier[153,157] name="eval"
        arguments: Literal[159,166] value="value" raw="\"value\""
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var value=1;console.log((0,eval)("value"));value=2;console.log((0,eval)("value"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var value=1;console.log((0,eval)("value")),value=2,console.log((0,eval)("value"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var value=1;console.log((0,eval)("value")),value=2,console.log((0,eval)("value"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var value=1;console.log((0,eval)("value")),value=2,console.log((0,eval)("value"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var value=1
console.log((0,eval)("value"))
value=2
console.log((0,eval)("value"))

```
