## tokenizes: tokens

```
class[0,5] name[6,9] extends[10,17] comment[20,38|22,38|20,22]// name[41,42] {[43,44] }[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ClassDeclaration[0,45]
    id: Identifier[6,9] name="foo"
    superClass: Identifier[41,42] name="f"
    body: ClassBody[43,45]
```

## prints {"mode":"beautify"}: code

```
class foo extends f {}
```

## prints {"mode":"minify"}: code

```
class foo extends f{}
```

## prints {"mode":"copy"}: code

```
class foo extends
  // prettier-ignore
  f {}

```
