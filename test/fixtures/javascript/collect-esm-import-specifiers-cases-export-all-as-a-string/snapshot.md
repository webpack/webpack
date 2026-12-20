## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] string[12,25|13,24]="string name" name[26,30] string[31,36|32,35]="./a" ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExportAllDeclaration[0,37]
    exported: Literal[12,25] value="string name" raw="'string name'"
    source: Literal[31,36] value="./a" raw="'./a'"
```

## prints {"mode":"beautify"}: code

```
export * as "string name" from "./a";
```

## prints {"mode":"minify"}: code

```
export*as"string name"from"./a";
```

## prints {"mode":"copy"}: code

```
export * as 'string name' from './a';
```
