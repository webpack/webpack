## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] name[29,30] =>[30,32] name[32,33] +/-[33,34] num[34,35] )[35,36] ?.[36,38] ([38,39] num[39,40] )[40,41] )[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,43]
    expression: CallExpression[14,42]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: ChainExpression[26,41]
        expression: CallExpression[26,41] optional
          callee: CallExpression[26,36]
            callee: Identifier[26,28] name="id"
            arguments: ArrowFunctionExpression[29,35] expression
              params: Identifier[29,30] name="x"
              body: BinaryExpression[32,35] operator="+"
                left: Identifier[32,33] name="x"
                right: Literal[34,35] value=1 raw="1"
          arguments: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
console.log(id((x) => x + 1)?.(1));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(x=>x+1)?.(1));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
console.log((x=>x+1)(1));
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(x=>x+1)?.(1));

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"optionalAnswer"}}: code

```
console.log(2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"optionalAnswer"}}: check

```
{"profiles":166,"actualScript":83,"actualModule":83,"recovered":true}
```
