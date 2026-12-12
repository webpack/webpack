## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[21,28] ([28,29] )[29,30] {[31,32] }[32,33] name[37,43] name[44,52] name[55,64] ([64,65] )[65,66] {[67,68] }[68,69] }[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: ClassDeclaration[0,71]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,71]
      body[0]: PropertyDefinition[12,18]
        key: Identifier[12,18] name="public"
      body[1]: MethodDefinition[21,33] kind="method"
        key: Identifier[21,28] name="private"
        value: FunctionExpression[28,33]
          body: BlockStatement[31,33]
      body[2]: PropertyDefinition[37,52] static
        key: Identifier[44,52] name="readonly"
      body[3]: MethodDefinition[55,69] kind="method"
        key: Identifier[55,64] name="protected"
        value: FunctionExpression[64,69]
          body: BlockStatement[67,69]
```

## prints {"mode":"beautify"}: code

```
class C {
  public;
  private() {}
  static readonly;
  protected() {}
}
```

## prints {"mode":"minify"}: code

```
class C{public;private(){}static readonly;protected(){}}
```

## prints {"mode":"copy"}: code

```
class C {
  public
  private() {}

  static readonly
  protected() {}
}

```
