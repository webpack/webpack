## tokenizes: tokens

```
try[0,3] {[4,5] }[6,7] catch[8,13] ([14,15] name[15,18] )[18,19] {[20,21] }[22,23] name[24,27] name[28,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: TryStatement[0,23]
    block: BlockStatement[4,7]
    handler: CatchClause[8,23]
      param: Identifier[15,18] name="foo"
      body: BlockStatement[20,23]
  body[1]: VariableDeclaration[24,32] kind="let"
    declarations: VariableDeclarator[28,31]
      id: Identifier[28,31] name="foo"
```

## prints {"mode":"beautify"}: code

```
try {} catch (foo) {}
let foo;
```

## prints {"mode":"minify"}: code

```
try{}catch(foo){}let foo;
```

## prints {"mode":"copy"}: code

```
try {
} catch (foo) {
}
let foo;

```
