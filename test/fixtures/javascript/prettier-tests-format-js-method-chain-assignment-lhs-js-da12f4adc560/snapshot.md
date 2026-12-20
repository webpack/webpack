## tokenizes: tokens

```
name[0,8] .[8,9] name[9,22] ([22,23] string[23,39|24,38]="#output-abcdef" )[39,40] .[40,41] name[41,52] =[53,54] `[55,56] template[56,73] ${[73,75] name[75,76] .[76,77] name[77,84] }[84,85] template[85,85] `[85,86] ;[86,87] name[89,97] .[97,98] name[98,111] ([111,112] string[112,115|113,114]="p" )[115,116] .[116,117] name[117,128] =[129,130] `[131,132] template[132,185] ${[185,187] name[187,197] }[197,198] template[198,198] `[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: ExpressionStatement[0,87]
    expression: AssignmentExpression[0,86] operator="="
      left: MemberExpression[0,52]
        object: CallExpression[0,40]
          callee: MemberExpression[0,22]
            object: Identifier[0,8] name="document"
            property: Identifier[9,22] name="querySelector"
          arguments: Literal[23,39] value="#output-abcdef" raw="\"#output-abcdef\""
        property: Identifier[41,52] name="textContent"
      right: TemplateLiteral[55,86]
        quasis[0]: TemplateElement[56,73] value={"raw":"metaKey pressed? ","cooked":"metaKey pressed? "}
        quasis[1]: TemplateElement[85,85] value={"raw":"","cooked":""} tail
        expressions: MemberExpression[75,84]
          object: Identifier[75,76] name="e"
          property: Identifier[77,84] name="metaKey"
  body[1]: ExpressionStatement[89,200]
    expression: AssignmentExpression[89,199] operator="="
      left: MemberExpression[89,128]
        object: CallExpression[89,116]
          callee: MemberExpression[89,111]
            object: Identifier[89,97] name="document"
            property: Identifier[98,111] name="querySelector"
          arguments: Literal[112,115] value="p" raw="\"p\""
        property: Identifier[117,128] name="textContent"
      right: TemplateLiteral[131,199]
        quasis[0]: TemplateElement[132,185] value={"raw":"Shader program did not link successfully. Error log: ","cooked":"Shader program did not link successfully. Error log: "}
        quasis[1]: TemplateElement[198,198] value={"raw":"","cooked":""} tail
        expressions: Identifier[187,197] name="linkErrLog"
```

## prints {"mode":"beautify"}: code

```
document.querySelector("#output-abcdef").textContent =
  `metaKey pressed? ${e.metaKey}`;

document.querySelector("p").textContent =
  `Shader program did not link successfully. Error log: ${linkErrLog}`;
```

## prints {"mode":"minify"}: code

```
document.querySelector("#output-abcdef").textContent=`metaKey pressed? ${e.metaKey}`;document.querySelector("p").textContent=`Shader program did not link successfully. Error log: ${linkErrLog}`;
```

## prints {"mode":"copy"}: code

```
document.querySelector("#output-abcdef").textContent = `metaKey pressed? ${e.metaKey}`;

document.querySelector("p").textContent = `Shader program did not link successfully. Error log: ${linkErrLog}`;

```
