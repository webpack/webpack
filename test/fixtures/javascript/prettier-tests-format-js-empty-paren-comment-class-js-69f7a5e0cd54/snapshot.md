## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] comment[12,97|14,95|12,14]/* name[100,106] name[107,110] name[111,126] ([126,127] )[127,128] {[129,130] }[133,134] }[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body: ClassDeclaration[0,136]
    id: Identifier[6,7] name="x"
    body: ClassBody[8,136]
      body: MethodDefinition[100,134] static kind="get"
        key: Identifier[111,126] name="defaultSettings"
        value: FunctionExpression[126,134]
          body: BlockStatement[129,134]
```

## prints {"mode":"beautify"}: code

```
class x {
  static get defaultSettings() {}
}
```

## prints {"mode":"minify"}: code

```
class x{static get defaultSettings(){}}
```

## prints {"mode":"copy"}: code

```
class x {
  /**
  * Set of default settings to be applied to model fetch calls in DAO layer.
  */
  static get defaultSettings() {
  }
}

```
