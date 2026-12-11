## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,17|15,16]="o" ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExportAllDeclaration[0,18]
    source: Literal[14,17] value="o" raw="'o'"
```

## prints {"mode":"beautify"}: code

```
export * from "o";
```

## prints {"mode":"minify"}: code

```
export*from"o";
```

## prints {"mode":"copy"}: code

```
export * from 'o';
```
