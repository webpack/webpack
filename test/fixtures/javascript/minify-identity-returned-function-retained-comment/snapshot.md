## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] comment[29,37|31,35|29,31]/* name[37,38] =>[38,40] name[40,41] +/-[41,42] num[42,43] )[43,44] ([44,45] num[45,46] )[46,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,49]
    expression: CallExpression[14,48]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,47]
        callee: CallExpression[26,44]
          callee: Identifier[26,28] name="id"
          arguments: ArrowFunctionExpression[37,43] expression
            params: Identifier[37,38] name="x"
            body: BinaryExpression[40,43] operator="+"
              left: Identifier[40,41] name="x"
              right: Literal[42,43] value=1 raw="1"
        arguments: Literal[45,46] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(id((x) => x + 1)(1));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(x=>x+1)(1));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"format":{"comments":"all"},"mode":"minify","ecma":2020}: code

```
console.log((x=>x)(/*keep*/x=>x+1)(1));
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(/*keep*/x=>x+1)(1));

```
