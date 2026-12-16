## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] function[29,37] name[38,46] ([46,47] name[47,48] )[48,49] {[49,50] return[50,56] name[57,58] +/-[58,59] num[59,60] }[60,61] )[61,62] ([62,63] num[63,64] )[64,65] )[65,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,67]
    expression: CallExpression[14,66]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,65]
        callee: CallExpression[26,62]
          callee: Identifier[26,28] name="id"
          arguments: FunctionExpression[29,61]
            id: Identifier[38,46] name="retained"
            params: Identifier[47,48] name="x"
            body: BlockStatement[49,61]
              body: ReturnStatement[50,60]
                argument: BinaryExpression[57,60] operator="+"
                  left: Identifier[57,58] name="x"
                  right: Literal[59,60] value=1 raw="1"
        arguments: Literal[63,64] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
console.log(
  id(
    function retained(x) {
      return x + 1;
    }
  )(1)
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(function retained(x){return x+1})(1));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":true,"module":false,"keep_fnames":true,"mode":"minify","ecma":2020}: code

```
console.log(2);
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(function retained(x){return x+1})(1));

```
