## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,23] ([23,24] )[24,25] {[26,27] const[32,37] name[38,39] =[40,41] new[42,45] .[45,46] name[46,52] ;[52,53] }[56,57] }[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ClassDeclaration[0,59]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,59]
      body: MethodDefinition[12,57] kind="constructor"
        key: Identifier[12,23] name="constructor"
        value: FunctionExpression[23,57]
          body: BlockStatement[26,57]
            body: VariableDeclaration[32,53] kind="const"
              declarations: VariableDeclarator[38,52]
                id: Identifier[38,39] name="x"
                init: MetaProperty[42,52]
                  meta: Identifier[42,45] name="new"
                  property: Identifier[46,52] name="target"
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {
    const x = new.target;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){const x=new.target}}
```

## prints {"mode":"copy"}: code

```
class A {
  constructor() {
    const x =
new.target;
  }
}

```
