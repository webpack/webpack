## tokenizes: tokens

```
import[0,6] name[7,16] name[17,21] string[22,27|23,26]="foo" ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,28]
    specifiers: ImportDefaultSpecifier[7,16]
      local: Identifier[7,16] name="interface"
    source: Literal[22,27] value="foo" raw="\"foo\""
```

## parses: errors

```
warning[7,16]:unexpected-reserved-word warning[7,16]:strict-eval-arguments-binding
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:7)
```
