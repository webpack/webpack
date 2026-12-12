## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] num[24,25] ;[25,26] return[27,33] name[34,35] ;[35,36] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,38]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="x"
          init: Literal[24,25] value=1 raw="1"
      body[1]: ReturnStatement[27,36]
        argument: Identifier[34,35] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  var x = 1;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(x){var x=1;return x}
```

## prints {"mode":"copy"}: code

```
function f(x) { var x = 1; return x; }
```
