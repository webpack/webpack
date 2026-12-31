## parses: tree

```
Program[0,104] sourceType="module"
  body: VariableDeclaration[69,103] kind="const"
    declarations: VariableDeclarator[75,102]
      id: Identifier[75,80] name="calls"
      init: JSXFragment[83,102]
        openingFragment: JSXOpeningFragment[83,85]
        children: JSXElement[85,99]
          openingElement: JSXOpeningElement[85,94]
            name: JSXIdentifier[86,87] name="a"
            attributes: JSXAttribute[88,93]
              name: JSXIdentifier[88,89] name="b"
              value: Literal[90,93] value="c" raw="\"c\""
          children: JSXText[94,95] value="d" raw="d"
          closingElement: JSXClosingElement[95,99]
            name: JSXIdentifier[97,98] name="a"
        closingFragment: JSXClosingFragment[99,102]
```

## prints {"mode":"beautify"}: code

```
const calls = (
  <>
    <a b="c">d</a>
  </>
);
```

## prints {"mode":"minify"}: code

```
const calls=<><a b="c">d</a></>;
```

## turns into calls {"mode":"beautify","throwIfNamespace":false}: code

```
const calls = h.create(Part, null, h.create("a", { b: "c" }, "d"));
```

## turns into calls {"mode":"minify","runtime":"classic","throwIfNamespace":false}: code

```
const calls=h.create(Part,null,h.create("a",{b:"c"},"d"));
```

## turns into calls {"mode":"minify","development":true,"throwIfNamespace":false}: code

```
const calls=h.create(Part,null,h.create("a",{b:"c"},"d"));
```
