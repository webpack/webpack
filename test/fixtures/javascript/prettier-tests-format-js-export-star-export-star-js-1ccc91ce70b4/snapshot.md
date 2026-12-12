## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,19|15,18]="mod" ;[19,20] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportAllDeclaration[0,20]
    source: Literal[14,19] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
export * from "mod";
```

## prints {"mode":"minify"}: code

```
export*from"mod";
```

## prints {"mode":"copy"}: code

```
export * from "mod";


```
