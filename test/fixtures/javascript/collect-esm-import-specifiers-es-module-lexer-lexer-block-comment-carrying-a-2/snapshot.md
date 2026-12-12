## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] comment[21,26|23,24|21,23]/* function[27,35] name[36,39] ([40,41] )[41,42] {[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,20]
    declaration: Identifier[15,20] name="async"
  body[1]: FunctionDeclaration[27,45]
    id: Identifier[36,39] name="foo"
    body: BlockStatement[43,45]
```

## prints {"mode":"beautify"}: code

```
export default async;
function foo() {}
```

## prints {"mode":"minify"}: code

```
export default async;function foo(){}
```

## prints {"mode":"copy"}: code

```
export default async /*
*/ function foo () {}
```
