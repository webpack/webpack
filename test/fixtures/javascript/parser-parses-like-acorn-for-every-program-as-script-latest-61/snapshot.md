## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[15,18] .[18,19] name[19,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: FunctionDeclaration[0,27]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,27]
      body: ExpressionStatement[15,25]
        expression: MetaProperty[15,25]
          meta: Identifier[15,18] name="new"
          property: Identifier[19,25] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  new.target;
}
```

## prints {"mode":"minify"}: code

```
function f(){new.target}
```

## prints {"mode":"copy"}: code

```
function f() { new.target }
```
