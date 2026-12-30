## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[13,14] const[14,19] name[20,21] =[21,22] [[22,23] num[23,24] ,[24,25] comment[25,30|27,28|25,27]/* num[30,31] ][31,32] ;[32,33] name[33,34] ([34,35] name[35,36] [[36,37] num[37,38] ][38,39] ,[39,40] name[40,41] [[41,42] num[42,43] ][43,44] )[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,11] name="w3"
    body: BlockStatement[13,46]
      body[0]: VariableDeclaration[14,33] kind="const"
        declarations: VariableDeclarator[20,32]
          id: Identifier[20,21] name="a"
          init: ArrayExpression[22,32]
            elements[0]: Literal[23,24] value=1 raw="1"
            elements[1]: Literal[30,31] value=2 raw="2"
      body[1]: ExpressionStatement[33,45]
        expression: CallExpression[33,45]
          callee: Identifier[33,34] name="f"
          arguments[0]: MemberExpression[35,39] computed
            object: Identifier[35,36] name="a"
            property: Literal[37,38] value=0 raw="0"
          arguments[1]: MemberExpression[40,44] computed
            object: Identifier[40,41] name="a"
            property: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function w3() {
  const a = [1, 2];
  f(a[0], a[1]);
}
```

## prints {"mode":"minify"}: code

```
function w3(){const a=[1,2];f(a[0],a[1])}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
function w3(){let a=[1,/*c*/2];f(a[0],a[1])}
```

## prints {"mode":"copy"}: code

```
function w3(){const a=[1,/*c*/2];f(a[0],a[1])}
```
