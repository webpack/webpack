## tokenizes: tokens

```
name[0,3] name[4,12]="ina" ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,12] name="ina"
```

## prints {"mode":"beautify"}: code

```
let ina;
```

## prints {"mode":"copy"}: code

```
let in\u0061;

```
