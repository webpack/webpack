## tokenizes: tokens

```
export[0,6] *[6,7] name[7,11] string[11,16|12,15]="./a" ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportAllDeclaration[0,17]
    source: Literal[11,16] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export * from "./a";
```

## prints {"mode":"minify"}: code

```
export*from"./a";
```

## prints {"mode":"copy"}: code

```
export*from"./a";
```
