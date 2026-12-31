## parses: tree

```
Program[0,79] sourceType="module"
  body: VariableDeclaration[53,78] kind="const"
    declarations: VariableDeclarator[59,77]
      id: Identifier[59,64] name="calls"
      init: JSXFragment[67,77]
        openingFragment: JSXOpeningFragment[67,69]
        children: JSXElement[69,74]
          openingElement: JSXOpeningElement[69,74] selfClosing
            name: JSXIdentifier[70,71] name="a"
        closingFragment: JSXClosingFragment[74,77]
```

## prints {"mode":"beautify"}: code

```
const calls = (
  <>
    <a />
  </>
);
```

## prints {"mode":"minify"}: code

```
const calls=<><a/></>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
const calls = h.x(Fragment, null, h.x("a", null));
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=h.x(Fragment,null,h.x("a",null));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
const calls=h.x(Fragment,null,h.x("a",null));
```
