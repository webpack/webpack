## tokenizes: tokens

```
const[9,14] name[15,17] =[18,19] name[20,21] =>[22,24] name[25,26] ;[26,27] name[36,43] .[43,44] name[44,47] ([47,48] name[48,50] ([50,51] name[51,52] =>[53,55] name[56,57] +/-[58,59] num[60,61] )[61,62] ([62,63] num[63,64] )[64,65] ,[65,66] name[67,69] ([69,70] ([70,71] name[71,72] =>[73,75] name[76,77] +/-[78,79] num[80,81] )[81,82] ([82,83] num[83,84] )[84,85] )[85,86] )[86,87] ;[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: VariableDeclaration[9,27] kind="const"
    declarations: VariableDeclarator[15,26]
      id: Identifier[15,17] name="id"
      init: ArrowFunctionExpression[20,26] expression
        params: Identifier[20,21] name="x"
        body: Identifier[25,26] name="x"
  body[1]: ExpressionStatement[36,88]
    expression: CallExpression[36,87]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments[0]: CallExpression[48,65]
        callee: CallExpression[48,62]
          callee: Identifier[48,50] name="id"
          arguments: ArrowFunctionExpression[51,61] expression
            params: Identifier[51,52] name="x"
            body: BinaryExpression[56,61] operator="+"
              left: Identifier[56,57] name="x"
              right: Literal[60,61] value=1 raw="1"
        arguments: Literal[63,64] value=1 raw="1"
      arguments[1]: CallExpression[67,86]
        callee: Identifier[67,69] name="id"
        arguments: CallExpression[70,85]
          callee: ArrowFunctionExpression[71,81] expression
            params: Identifier[71,72] name="x"
            body: BinaryExpression[76,81] operator="+"
              left: Identifier[76,77] name="x"
              right: Literal[80,81] value=1 raw="1"
          arguments: Literal[83,84] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(id((x) => x + 1)(1), id(((x) => x + 1)(2)));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(x=>x+1)(1),id((x=>x+1)(2)));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"passes":3,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"mode":"minify","ecma":2020,"module":false}: code

```
console.log(2,3);
```

## prints {"mode":"copy"}: code

```

        const id = x => x;
        console.log(id(x => x + 1)(1), id((x => x + 1)(2)));

```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"ecma":2020}: code

```
console.log(2,3);
```
