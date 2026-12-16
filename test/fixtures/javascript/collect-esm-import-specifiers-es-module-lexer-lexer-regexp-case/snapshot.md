## tokenizes: tokens

```
class[7,12] name[13,19] {[20,21] }[29,30] regexp[38,75|39,74]=/("|')(?<value>(\\(\1)|[^\1])*)?(\1)/ .[75,76] name[76,80] ([80,81] `[81,82] template[82,92]="'\\\"\\'aa'" `[92,93] )[93,94] ;[94,95] const[103,108] name[109,110] =[111,112] `[113,114] template[114,115] ${[115,117] name[117,122] .[122,123] name[123,130] ([130,131] regexp[131,139|132,137|138,139]=/[\\"]/g ,[139,140] string[141,147|142,146]="\\$&" )[147,148] }[148,149] template[149,150] `[150,151] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ClassDeclaration[7,30]
    id: Identifier[13,19] name="Number"
    body: ClassBody[20,30]
  body[1]: ExpressionStatement[38,95]
    expression: CallExpression[38,94]
      callee: MemberExpression[38,80]
        object: Literal[38,75] raw="/(\"|')(?<value>(\\\\(\\1)|[^\\1])*)?(\\1)/"
        property: Identifier[76,80] name="exec"
      arguments: TemplateLiteral[81,93]
        quasis: TemplateElement[82,92] value={"raw":"'\\\\\"\\\\'aa'","cooked":"'\\\"\\'aa'"} tail
  body[2]: VariableDeclaration[103,151] kind="const"
    declarations: VariableDeclarator[109,151]
      id: Identifier[109,110] name="x"
      init: TemplateLiteral[113,151]
        quasis[0]: TemplateElement[114,115] value={"raw":"\"","cooked":"\""}
        quasis[1]: TemplateElement[149,150] value={"raw":"\"","cooked":"\""} tail
        expressions: CallExpression[117,148]
          callee: MemberExpression[117,130]
            object: Identifier[117,122] name="label"
            property: Identifier[123,130] name="replace"
          arguments[0]: Literal[131,139] raw="/[\\\\\"]/g"
          arguments[1]: Literal[141,147] value="\\$&" raw="\"\\\\$&\""
```

## prints {"mode":"beautify"}: code

```
class Number {}

/("|')(?<value>(\\(\1)|[^\1])*)?(\1)/.exec(`'\\"\\'aa'`);

const x = `"${label.replace(/[\\"]/g, "\\$&")}"`;
```

## prints {"mode":"minify"}: code

```
class Number{}/("|')(?<value>(\\(\1)|[^\1])*)?(\1)/.exec(`'\\"\\'aa'`);const x=`"${label.replace(/[\\"]/g,"\\$&")}"`;
```

## prints {"mode":"copy"}: code

```

      class Number {

      }

      /("|')(?<value>(\\(\1)|[^\1])*)?(\1)/.exec(`'\\"\\'aa'`);

      const x = `"${label.replace(/[\\"]/g, "\\$&")}"`
    
```
