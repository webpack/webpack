## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,15] name[18,19] }[20,21] class[23,28] name[29,33] {[34,35] name[38,39] [[42,43] name[43,44] ][44,45] ([46,47] )[47,48] {[49,50] }[50,51] }[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ClassDeclaration[0,21]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,21]
      body[0]: PropertyDefinition[14,15]
        key: Identifier[14,15] name="x"
      body[1]: PropertyDefinition[18,19]
        key: Identifier[18,19] name="y"
  body[1]: ClassDeclaration[23,53]
    id: Identifier[29,33] name="Foo2"
    body: ClassBody[34,53]
      body[0]: PropertyDefinition[38,39]
        key: Identifier[38,39] name="p"
      body[1]: MethodDefinition[42,51] computed kind="method"
        key: Identifier[43,44] name="m"
        value: FunctionExpression[46,51]
          body: BlockStatement[49,51]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  x;
  y;
}

class Foo2 {
  p;
  [m]() {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{x;y}class Foo2{p;[m](){}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  x
  y
}

class Foo2 {
  p
  [m] () {}
}

```
