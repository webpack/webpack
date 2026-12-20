## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] name[11,15] ([15,16] )[16,17] ;[17,18] var[19,22] {[23,24] name[25,31] }[32,33] =[34,35] name[36,40] ;[40,41] name[42,46] ([46,47] {[47,48] name[49,53] ,[53,54] name[55,61] }[62,63] )[63,64] ;[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,8] name="zKey"
      init: CallExpression[11,17]
        callee: Identifier[11,15] name="read"
  body[1]: VariableDeclaration[19,41] kind="var"
    declarations: VariableDeclarator[23,40]
      id: ObjectPattern[23,33]
        properties: Property[25,31] shorthand kind="init"
          key: Identifier[25,31] name="zOther"
          value: Identifier[25,31] name="zOther"
      init: Identifier[36,40] name="zKey"
  body[2]: ExpressionStatement[42,65]
    expression: CallExpression[42,64]
      callee: Identifier[42,46] name="sink"
      arguments: ObjectExpression[47,63]
        properties[0]: Property[49,53] shorthand kind="init"
          key: Identifier[49,53] name="zKey"
          value: Identifier[49,53] name="zKey"
        properties[1]: Property[55,61] shorthand kind="init"
          key: Identifier[55,61] name="zOther"
          value: Identifier[55,61] name="zOther"
```

## prints {"mode":"beautify"}: code

```
var zKey = read();
var { zOther } = zKey;
sink({ zKey: zKey, zOther: zOther });
```

## prints {"mode":"minify"}: code

```
var zKey=read();var{zOther}=zKey;sink({zKey:zKey,zOther:zOther});
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{}}}: code

```
var zKey=read(),{K:zOther}=zKey;sink({v:zKey,K:zOther});
```

## prints {"mode":"copy"}: code

```
var zKey = read(); var { zOther } = zKey; sink({ zKey, zOther });
```
