## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] new[17,20] .[20,21] name[21,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,29]
      body: ExpressionStatement[17,27]
        expression: MetaProperty[17,27]
          meta: Identifier[17,20] name="new"
          property: Identifier[21,27] name="target"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  new.target;
}
```

## prints {"mode":"minify"}: code

```
function foo(){new.target}
```

## prints {"mode":"copy"}: code

```
function foo() { new.target }

```
