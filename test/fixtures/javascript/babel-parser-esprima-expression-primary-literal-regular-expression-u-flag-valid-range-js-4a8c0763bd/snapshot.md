## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,60|9,58|59,60]=/[\u{61}-b][\u0061-b][a-\u{62}][a-\u0062]\u{1ffff}/u ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: VariableDeclaration[0,61] kind="var"
    declarations: VariableDeclarator[4,60]
      id: Identifier[4,5] name="x"
      init: Literal[8,60] raw="/[\\u{61}-b][\\u0061-b][a-\\u{62}][a-\\u0062]\\u{1ffff}/u"
```

## prints {"mode":"beautify"}: code

```
var x = /[\u{61}-b][\u0061-b][a-\u{62}][a-\u0062]\u{1ffff}/u;
```

## prints {"mode":"minify"}: code

```
var x=/[\u{61}-b][\u0061-b][a-\u{62}][a-\u0062]\u{1ffff}/u;
```

## prints {"mode":"copy"}: code

```
var x = /[\u{61}-b][\u0061-b][a-\u{62}][a-\u0062]\u{1ffff}/u;

```
