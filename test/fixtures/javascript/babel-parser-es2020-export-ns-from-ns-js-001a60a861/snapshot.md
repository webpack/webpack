## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,13] name[14,18] string[19,25|20,24]="test" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportAllDeclaration[0,26]
    exported: Identifier[12,13] name="A"
    source: Literal[19,25] value="test" raw="'test'"
```

## prints {"mode":"beautify"}: code

```
export * as A from "test";
```

## prints {"mode":"minify"}: code

```
export*as A from"test";
```

## prints {"mode":"copy"}: code

```
export * as A from 'test';

```
