## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] function[29,37] name[38,43] ([43,44] name[44,45] )[45,46] {[46,47] return[47,53] name[54,59] .[59,60] name[60,64] +/-[64,65] string[65,68|66,67]=":" +/-[68,69] name[69,70] }[70,71] )[71,72] ([72,73] num[73,74] )[74,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,77]
    expression: CallExpression[14,76]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,75]
        callee: CallExpression[26,72]
          callee: Identifier[26,28] name="id"
          arguments: FunctionExpression[29,71]
            id: Identifier[38,43] name="named"
            params: Identifier[44,45] name="x"
            body: BlockStatement[46,71]
              body: ReturnStatement[47,70]
                argument: BinaryExpression[54,70] operator="+"
                  left: BinaryExpression[54,68] operator="+"
                    left: MemberExpression[54,64]
                      object: Identifier[54,59] name="named"
                      property: Identifier[60,64] name="name"
                    right: Literal[65,68] value=":" raw="\":\""
                  right: Identifier[69,70] name="x"
        arguments: Literal[73,74] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
console.log(
  id(
    function named(x) {
      return named.name + ":" + x;
    }
  )(1)
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(function named(x){return named.name+":"+x})(1));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"keep_fnames":true,"mode":"minify","ecma":2020}: code

```
console.log(function named(x){return named.name+`:`+x}(1));
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(function named(x){return named.name+":"+x})(1));

```
