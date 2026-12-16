## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,21] .[21,22] name[22,25] ([25,26] name[26,28] ([28,29] function[29,37] ([37,38] name[38,39] )[39,40] {[40,41] return[41,47] name[48,49] +/-[49,50] num[50,51] }[51,52] )[52,53] ([53,54] string[54,57|55,56]="2" )[57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: ExpressionStatement[14,60]
    expression: CallExpression[14,59]
      callee: MemberExpression[14,25]
        object: Identifier[14,21] name="console"
        property: Identifier[22,25] name="log"
      arguments: CallExpression[26,58]
        callee: CallExpression[26,53]
          callee: Identifier[26,28] name="id"
          arguments: FunctionExpression[29,52]
            params: Identifier[38,39] name="x"
            body: BlockStatement[40,52]
              body: ReturnStatement[41,51]
                argument: BinaryExpression[48,51] operator="+"
                  left: Identifier[48,49] name="x"
                  right: Literal[50,51] value=1 raw="1"
        arguments: Literal[54,57] value="2" raw="\"2\""
```

## prints {"mode":"beautify"}: code

```
const id = x => x;
console.log(
  id(
    function(x) {
      return x + 1;
    }
  )("2")
);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;console.log(id(function(x){return x+1})("2"));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
console.log(`21`);
```

## prints {"mode":"copy"}: code

```
const id=x=>x;console.log(id(function(x){return x+1})("2"));

```
