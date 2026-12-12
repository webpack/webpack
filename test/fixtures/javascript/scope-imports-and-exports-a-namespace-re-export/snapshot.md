## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,13] name[14,18] string[19,22|20,21]="q" ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportAllDeclaration[0,23]
    exported: Identifier[12,13] name="p"
    source: Literal[19,22] value="q" raw="'q'"
```

## prints {"mode":"beautify"}: code

```
export * as p from "q";
```

## prints {"mode":"minify"}: code

```
export*as p from"q";
```

## prints {"mode":"copy"}: code

```
export * as p from 'q';
```
