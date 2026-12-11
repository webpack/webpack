## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] comment[21,28|23,26|21,23]/* function[29,37] name[38,41] ([42,43] )[43,44] {[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExportDefaultDeclaration[0,47]
    declaration: FunctionDeclaration[15,47] async
      id: Identifier[38,41] name="foo"
      body: BlockStatement[45,47]
```

## prints {"mode":"beautify"}: code

```
export default async function foo() {}
```

## prints {"mode":"minify"}: code

```
export default async function foo(){}
```

## prints {"mode":"copy"}: code

```
export default async /* c */ function foo () {}
```
