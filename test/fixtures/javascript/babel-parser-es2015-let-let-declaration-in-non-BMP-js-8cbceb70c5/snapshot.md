## tokenizes: tokens

```
name[0,3] name[4,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,23] kind="let"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,22] name="in𝐬𝐭𝐚𝐧𝐜𝐞𝐨𝐟"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
let in𝐬𝐭𝐚𝐧𝐜𝐞𝐨𝐟;
```
