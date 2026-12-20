## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,30]
    declaration: FunctionDeclaration[15,30]
      id: Identifier[24,25] name="f"
      body: BlockStatement[28,30]
  body[1]: EmptyStatement[30,31]
```

## prints {"mode":"beautify"}: code

```
export default function f() {}
```

## prints {"mode":"minify"}: code

```
export default function f(){}
```

## prints {"mode":"copy"}: code

```
export default function f() {};
```
