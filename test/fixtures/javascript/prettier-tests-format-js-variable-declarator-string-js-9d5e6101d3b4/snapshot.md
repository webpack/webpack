## tokenizes: tokens

```
name[0,8] [[8,9] num[9,10] ][10,11] .[11,12] name[12,21] =[22,23] string[24,92|25,91]="<div></div><div></div><div></div><div></div><div></div><div></div>" ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[0,93]
    expression: AssignmentExpression[0,92] operator="="
      left: MemberExpression[0,21]
        object: MemberExpression[0,11] computed
          object: Identifier[0,8] name="elements"
          property: Literal[9,10] value=0 raw="0"
        property: Identifier[12,21] name="innerHTML"
      right: Literal[24,92] value="<div></div><div></div><div></div><div></div><div></div><div></div>" raw="'<div></div><div></div><div></div><div></div><div></div><div></div>'"
```

## prints {"mode":"beautify"}: code

```
elements[0].innerHTML =
  "<div></div><div></div><div></div><div></div><div></div><div></div>";
```

## prints {"mode":"minify"}: code

```
elements[0].innerHTML="<div></div><div></div><div></div><div></div><div></div><div></div>";
```

## prints {"mode":"copy"}: code

```
elements[0].innerHTML = '<div></div><div></div><div></div><div></div><div></div><div></div>';

```
