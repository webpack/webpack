## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,20] =[21,22] comment[27,102|29,102|27,29]// string[107,149|108,148]="<div class=\"ag-large-text\" tabindex=\"0\">" +/-[150,151] string[156,195|157,194]="<div class=\"ag-large-textarea\"></div>" +/-[196,197] string[202,210|203,209]="</div>" ;[210,211] }[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body: ClassDeclaration[0,213]
    id: Identifier[6,7] name="X"
    body: ClassBody[8,213]
      body: PropertyDefinition[12,211]
        key: Identifier[12,20] name="TEMPLATE"
        value: BinaryExpression[107,210] operator="+"
          left: BinaryExpression[107,195] operator="+"
            left: Literal[107,149] value="<div class=\"ag-large-text\" tabindex=\"0\">" raw="'<div class=\"ag-large-text\" tabindex=\"0\">'"
            right: Literal[156,195] value="<div class=\"ag-large-textarea\"></div>" raw="'<div class=\"ag-large-textarea\"></div>'"
          right: Literal[202,210] value="</div>" raw="'</div>'"
```

## prints {"mode":"beautify"}: code

```
class X {
  TEMPLATE='<div class="ag-large-text" tabindex="0">' +
    '<div class="ag-large-textarea"></div>' +
    "</div>";
}
```

## prints {"mode":"minify"}: code

```
class X{TEMPLATE='<div class="ag-large-text" tabindex="0">'+'<div class="ag-large-textarea"></div>'+"</div>"}
```

## prints {"mode":"copy"}: code

```
class X {
  TEMPLATE =
    // tab index is needed so we can focus, which is needed for keyboard events
    '<div class="ag-large-text" tabindex="0">' +
    '<div class="ag-large-textarea"></div>' +
    '</div>';
}

```
