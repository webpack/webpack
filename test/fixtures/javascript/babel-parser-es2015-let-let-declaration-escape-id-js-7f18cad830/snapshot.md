## tokenizes: tokens

```
name[0,3] name[4,40]="ɵResourceLoaderImpl_BaseFactory" end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,40] kind="let"
    declarations: VariableDeclarator[4,40]
      id: Identifier[4,40] name="ɵResourceLoaderImpl_BaseFactory"
```

## prints {"mode":"beautify"}: code

```
let ɵResourceLoaderImpl_BaseFactory;
```

## prints {"mode":"copy"}: code

```
let \u0275ResourceLoaderImpl_BaseFactory

```
