## tokenizes: tokens

```
name[0,3] name[4,5] =[9,10] string[10,22|11,21]="format me!" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,26] kind="let"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,5] name="i"
      init: Literal[10,22] value="format me!" raw="\"format me!\""
```

## prints {"mode":"beautify"}: code

```
let i = "format me!";
```

## prints {"mode":"minify"}: code

```
let i="format me!";
```

## prints {"mode":"copy"}: code

```
let i    ="format me!"   ;

```
