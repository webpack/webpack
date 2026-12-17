## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] class[19,24] {[24,25] }[25,26] ;[26,27] return[27,33] new[34,37] name[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="m"
    body: BlockStatement[12,40]
      body[0]: VariableDeclaration[13,27] kind="var"
        declarations: VariableDeclarator[17,26]
          id: Identifier[17,18] name="t"
          init: ClassExpression[19,26]
            body: ClassBody[24,26]
      body[1]: ReturnStatement[27,39]
        argument: NewExpression[34,39]
          callee: Identifier[38,39] name="t"
```

## prints {"mode":"beautify"}: code

```
function m() {
  var t = class {};
  return new t();
}
```

## prints {"mode":"minify"}: code

```
function m(){var t=class{};return new t}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function m(){return new class{}}
```

## prints {"mode":"copy"}: code

```
function m(){var t=class{};return new t}
```
