## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] [[14,15] name[15,16] ][16,17] [[20,21] string[21,24|22,23]="y" ][24,25] }[26,27] class[29,34] name[35,39] {[40,41] [[44,45] name[45,46] ][46,47] [[50,51] name[51,52] ][52,53] ([54,55] )[55,56] {[57,58] }[58,59] }[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ClassDeclaration[0,27]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,27]
      body[0]: PropertyDefinition[14,17] computed
        key: Identifier[15,16] name="x"
      body[1]: PropertyDefinition[20,25] computed
        key: Literal[21,24] value="y" raw="'y'"
  body[1]: ClassDeclaration[29,61]
    id: Identifier[35,39] name="Foo2"
    body: ClassBody[40,61]
      body[0]: PropertyDefinition[44,47] computed
        key: Identifier[45,46] name="p"
      body[1]: MethodDefinition[50,59] computed kind="method"
        key: Identifier[51,52] name="m"
        value: FunctionExpression[54,59]
          body: BlockStatement[57,59]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  [x];
  ["y"];
}

class Foo2 {
  [p];
  [m]() {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{[x];["y"]}class Foo2{[p];[m](){}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  [x]
  ['y']
}

class Foo2 {
  [p]
  [m] () {}
}

```
