## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] string[12,17|13,16]="foo" name[18,22] string[23,28|24,27]="foo" end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExportAllDeclaration[0,28]
    exported: Literal[12,17] value="foo" raw="\"foo\""
    source: Literal[23,28] value="foo" raw="'foo'"
```

## prints {"mode":"beautify"}: code

```
export * as "foo" from "foo";
```

## prints {"mode":"minify"}: code

```
export*as"foo"from"foo";
```

## prints {"mode":"copy"}: code

```
export * as "foo" from 'foo'

```
