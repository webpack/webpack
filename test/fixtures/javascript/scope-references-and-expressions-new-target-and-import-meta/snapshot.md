## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[15,18] .[18,19] name[19,25] ;[25,26] }[27,28] import[29,35] .[35,36] name[36,40] .[40,41] name[41,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,28]
      body: ExpressionStatement[15,26]
        expression: MetaProperty[15,25]
          meta: Identifier[15,18] name="new"
          property: Identifier[19,25] name="target"
  body[1]: ExpressionStatement[29,45]
    expression: MemberExpression[29,44]
      object: MetaProperty[29,40]
        meta: Identifier[29,35] name="import"
        property: Identifier[36,40] name="meta"
      property: Identifier[41,44] name="url"
```

## prints {"mode":"beautify"}: code

```
function f() {
  new.target;
}
import.meta.url;
```

## prints {"mode":"minify"}: code

```
function f(){new.target}import.meta.url;
```

## prints {"mode":"copy"}: code

```
function f() { new.target; } import.meta.url;
```
