## tokenizes: tokens

```
const[0,5] name[6,10] comment[11,21|13,19|11,13]/* =[22,23] `[24,25] template[25,38] `[38,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,10] name="html"
      init: TemplateLiteral[24,39]
        quasis: TemplateElement[25,38] value={"raw":"<DIV>\n\n</DIV>","cooked":"<DIV>\n\n</DIV>"} tail
```

## prints {"mode":"beautify"}: code

```
const html = `<DIV>\n\n</DIV>`;
```

## prints {"mode":"minify"}: code

```
const html=`<DIV>\n\n</DIV>`;
```

## prints {"mode":"copy"}: code

```
const html /* HTML */ = `<DIV>

</DIV>`;

```
