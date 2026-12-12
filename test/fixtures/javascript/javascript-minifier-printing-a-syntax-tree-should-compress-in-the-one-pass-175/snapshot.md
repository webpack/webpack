## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] class[20,25] {[25,26] }[26,27] ;[27,28] return[28,34] name[35,36] .[36,37] name[37,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,42]
      body[0]: VariableDeclaration[14,28] kind="var"
        declarations: VariableDeclarator[18,27]
          id: Identifier[18,19] name="b"
          init: ClassExpression[20,27]
            body: ClassBody[25,27]
      body[1]: ReturnStatement[28,41]
        argument: MemberExpression[35,41]
          object: Identifier[35,36] name="b"
          property: Identifier[37,41] name="name"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = class {};
  return b.name;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=class{};return b.name}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return class{}.name}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=class{};return b.name}
```
