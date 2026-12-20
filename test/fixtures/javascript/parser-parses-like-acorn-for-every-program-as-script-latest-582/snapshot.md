## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] string[12,25|13,24]="string name" name[26,30] string[31,34|32,33]="x" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportAllDeclaration[0,35]
    exported: Literal[12,25] value="string name" raw="'string name'"
    source: Literal[31,34] value="x" raw="'x'"
```

## prints {"mode":"beautify"}: code

```
export * as "string name" from "x";
```

## prints {"mode":"minify"}: code

```
export*as"string name"from"x";
```

## prints {"mode":"copy"}: code

```
export * as 'string name' from 'x';
```
