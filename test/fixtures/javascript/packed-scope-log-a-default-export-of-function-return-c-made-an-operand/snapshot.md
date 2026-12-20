## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([24,25] )[25,26] {[27,28] return[30,36] name[37,38] ;[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExportDefaultDeclaration[0,41]
    declaration: FunctionDeclaration[15,41]
      body: BlockStatement[27,41]
        body: ReturnStatement[30,39]
          argument: Identifier[37,38] name="c"
```

## prints {"mode":"beautify"}: code

```
export default function () {
  return c;
}
```

## prints {"mode":"minify"}: code

```
export default function(){return c}
```

## prints {"mode":"copy"}: code

```
export default function () {
	return c;
}

```
