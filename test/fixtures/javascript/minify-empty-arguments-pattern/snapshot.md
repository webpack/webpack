## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] [[18,19] ][19,20] =[21,22] name[23,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,34]
      body: VariableDeclaration[14,32] kind="var"
        declarations: VariableDeclarator[18,32]
          id: ArrayPattern[18,20]
          init: Identifier[23,32] name="arguments"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var [] = arguments;
}
```

## prints {"mode":"minify"}: code

```
function f(){var[]=arguments}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){var[]=arguments}
```

## prints {"mode":"copy"}: code

```
function f(){ var [] = arguments }

```
