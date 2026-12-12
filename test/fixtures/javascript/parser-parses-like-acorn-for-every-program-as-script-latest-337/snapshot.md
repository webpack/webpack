## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] new[19,22] .[22,23] name[23,29] }[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body: StaticBlock[10,31]
        body: ExpressionStatement[19,29]
          expression: MetaProperty[19,29]
            meta: Identifier[19,22] name="new"
            property: Identifier[23,29] name="target"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
    new.target;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static{new.target}}
```

## prints {"mode":"copy"}: code

```
class A { static { new.target } }
```
