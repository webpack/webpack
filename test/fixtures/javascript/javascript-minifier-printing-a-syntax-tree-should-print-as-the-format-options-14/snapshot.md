## tokenizes: tokens

```
name[0,1] =[2,3] string[4,22|5,21]="é😀Ā" ;[22,23] name[24,25] =[26,27] regexp[28,31|29,30]=/é/ ;[31,32] var[33,36] name[37,38] =[39,40] num[41,42] ;[42,43] name[44,45] =[46,47] {[48,49] name[50,51] :[51,52] num[53,54] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,22] value="é😀Ā" raw="'é\\u{1F600}\\u0100'"
  body[1]: ExpressionStatement[24,32]
    expression: AssignmentExpression[24,31] operator="="
      left: Identifier[24,25] name="y"
      right: Literal[28,31] raw="/é/"
  body[2]: VariableDeclaration[33,43] kind="var"
    declarations: VariableDeclarator[37,42]
      id: Identifier[37,38] name="é"
      init: Literal[41,42] value=1 raw="1"
  body[3]: ExpressionStatement[44,56]
    expression: AssignmentExpression[44,56] operator="="
      left: Identifier[44,45] name="z"
      right: ObjectExpression[48,56]
        properties: Property[50,54] kind="init"
          key: Identifier[50,51] name="é"
          value: Literal[53,54] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = "é😀Ā";
y = /é/;
var é = 1;
z = { "é": 1 };
```

## prints {"mode":"minify"}: code

```
x="é😀Ā";y=/é/;var é=1;z={"é":1};
```

## prints {"mode":"minify","format":{"ascii_only":true}}: code

```
x="\xe9\ud83d\ude00\u0100";y=/\xe9/;var \u00e9=1;z={"\xe9":1};
```

## prints {"mode":"copy"}: code

```
x = 'é\u{1F600}\u0100'; y = /é/; var é = 1; z = { é: 1 }
```
