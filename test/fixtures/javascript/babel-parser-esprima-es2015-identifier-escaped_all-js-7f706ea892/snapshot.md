## tokenizes: tokens

```
var[0,3] name[4,22]="ABC" ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,22] name="ABC"
```

## prints {"mode":"beautify"}: code

```
var ABC;
```

## prints {"mode":"copy"}: code

```
var \u{41}\u{42}\u{43};

```
