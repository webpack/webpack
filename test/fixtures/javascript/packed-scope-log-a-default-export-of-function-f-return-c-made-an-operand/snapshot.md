## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] return[31,37] name[38,39] ;[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExportDefaultDeclaration[0,42]
    declaration: FunctionDeclaration[15,42]
      id: Identifier[24,25] name="f"
      body: BlockStatement[28,42]
        body: ReturnStatement[31,40]
          argument: Identifier[38,39] name="c"
```

## prints {"mode":"beautify"}: code

```
export default function f() {
  return c;
}
```

## prints {"mode":"minify"}: code

```
export default function f(){return c}
```

## prints {"mode":"copy"}: code

```
export default function f() {
	return c;
}

```
