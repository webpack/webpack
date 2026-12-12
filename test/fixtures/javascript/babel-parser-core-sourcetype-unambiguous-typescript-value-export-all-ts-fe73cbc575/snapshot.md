## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,19|15,18]="bar" ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportAllDeclaration[0,20]
    source: Literal[14,19] value="bar" raw="\"bar\""
```

## prints {"mode":"beautify"}: code

```
export * from "bar";
```

## prints {"mode":"minify"}: code

```
export*from"bar";
```

## prints {"mode":"copy"}: code

```
export * from "bar";

```
