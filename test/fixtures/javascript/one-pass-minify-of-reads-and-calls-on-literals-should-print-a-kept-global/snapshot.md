## tokenizes: tokens

```
const[0,5] name[6,9] =[9,10] num[10,11] ;[11,12] name[12,15] ([15,16] name[16,19] ,[19,20] {[20,21] name[21,24] }[24,25] )[25,26] ;[26,27] const[27,32] name[33,37] =[37,38] num[38,39] ;[39,40] name[40,43] ([43,44] name[44,48] ,[48,49] name[49,53] ,[53,54] name[54,58] )[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,9] name="foo"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExpressionStatement[12,27]
    expression: CallExpression[12,26]
      callee: Identifier[12,15] name="log"
      arguments[0]: Identifier[16,19] name="foo"
      arguments[1]: ObjectExpression[20,25]
        properties: Property[21,24] shorthand kind="init"
          key: Identifier[21,24] name="foo"
          value: Identifier[21,24] name="foo"
  body[2]: VariableDeclaration[27,40] kind="const"
    declarations: VariableDeclarator[33,39]
      id: Identifier[33,37] name="many"
      init: Literal[38,39] value=2 raw="2"
  body[3]: ExpressionStatement[40,59]
    expression: CallExpression[40,59]
      callee: Identifier[40,43] name="log"
      arguments[0]: Identifier[44,48] name="many"
      arguments[1]: Identifier[49,53] name="many"
      arguments[2]: Identifier[54,58] name="many"
```

## prints {"mode":"beautify"}: code

```
const foo = 1;
log(foo, { foo: foo });
const many = 2;
log(many, many, many);
```

## prints {"mode":"minify"}: code

```
const foo=1;log(foo,{foo:foo});const many=2;log(many,many,many);
```

## prints {"mode":"copy"}: code

```
const foo=1;log(foo,{foo});const many=2;log(many,many,many)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const foo=1;log(1,{foo:1});const many=2;log(many,many,many);
```
