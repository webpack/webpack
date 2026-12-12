## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] name[20,27] ([27,28] name[28,43] ,[43,44] name[45,63] ,[63,64] name[65,75] )[75,76] ([76,77] name[77,86] )[86,87] ;[87,88] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: VariableDeclaration[0,88] kind="const"
    declarations: VariableDeclarator[6,87]
      id: Identifier[6,17] name="ArtistInput"
      init: CallExpression[20,87]
        callee: CallExpression[20,76]
          callee: Identifier[20,27] name="connect"
          arguments[0]: Identifier[28,43] name="mapStateToProps"
          arguments[1]: Identifier[45,63] name="mapDispatchToProps"
          arguments[2]: Identifier[65,75] name="mergeProps"
        arguments: Identifier[77,86] name="Component"
```

## prints {"mode":"beautify"}: code

```
const ArtistInput =
  connect(mapStateToProps, mapDispatchToProps, mergeProps)(Component);
```

## prints {"mode":"minify"}: code

```
const ArtistInput=connect(mapStateToProps,mapDispatchToProps,mergeProps)(Component);
```

## prints {"mode":"copy"}: code

```
const ArtistInput = connect(mapStateToProps, mapDispatchToProps, mergeProps)(Component);

```
