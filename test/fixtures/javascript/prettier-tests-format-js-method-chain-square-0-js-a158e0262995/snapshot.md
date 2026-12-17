## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] name[16,30] .[33,34] name[34,39] ([39,40] string[40,56|41,55]="jest version =" )[56,57] .[60,61] name[61,64] ([64,65] )[65,66] .[69,70] name[70,75] ([75,76] name[76,79] )[79,80] [[80,81] num[81,82] ][82,83] .[86,87] name[87,91] ([91,92] )[92,93] ;[93,94] const[96,101] name[102,111] =[112,113] name[114,118] ([118,119] string[119,157|120,156]=".org-lclp-edit-copy-url-banner__link" )[157,158] [[158,159] num[159,160] ][160,161] .[164,165] name[165,177] ([177,178] string[178,184|179,183]="href" )[184,185] .[188,189] name[189,196] ([196,197] this[197,201] .[201,202] name[202,217] )[217,218] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,94] kind="const"
    declarations: VariableDeclarator[6,93]
      id: Identifier[6,13] name="version"
      init: CallExpression[16,93]
        callee: MemberExpression[16,91]
          object: MemberExpression[16,83] computed
            object: CallExpression[16,80]
              callee: MemberExpression[16,75]
                object: CallExpression[16,66]
                  callee: MemberExpression[16,64]
                    object: CallExpression[16,57]
                      callee: MemberExpression[16,39]
                        object: Identifier[16,30] name="someLongString"
                        property: Identifier[34,39] name="split"
                      arguments: Literal[40,56] value="jest version =" raw="'jest version ='"
                    property: Identifier[61,64] name="pop"
                property: Identifier[70,75] name="split"
              arguments: Identifier[76,79] name="EOL"
            property: Literal[81,82] value=0 raw="0"
          property: Identifier[87,91] name="trim"
  body[1]: VariableDeclaration[96,219] kind="const"
    declarations: VariableDeclarator[102,218]
      id: Identifier[102,111] name="component"
      init: CallExpression[114,218]
        callee: MemberExpression[114,196]
          object: CallExpression[114,185]
            callee: MemberExpression[114,177]
              object: MemberExpression[114,161] computed
                object: CallExpression[114,158]
                  callee: Identifier[114,118] name="find"
                  arguments: Literal[119,157] value=".org-lclp-edit-copy-url-banner__link" raw="'.org-lclp-edit-copy-url-banner__link'"
                property: Literal[159,160] value=0 raw="0"
              property: Identifier[165,177] name="getAttribute"
            arguments: Literal[178,184] value="href" raw="'href'"
          property: Identifier[189,196] name="indexOf"
        arguments: MemberExpression[197,217]
          object: ThisExpression[197,201]
          property: Identifier[202,217] name="landingPageLink"
```

## prints {"mode":"beautify"}: code

```
const version =
  someLongString.split("jest version =").pop().split(EOL)[0].trim();

const component =
  find(".org-lclp-edit-copy-url-banner__link")[0].getAttribute("href").indexOf(
    this.landingPageLink
  );
```

## prints {"mode":"minify"}: code

```
const version=someLongString.split("jest version =").pop().split(EOL)[0].trim();const component=find(".org-lclp-edit-copy-url-banner__link")[0].getAttribute("href").indexOf(this.landingPageLink);
```

## prints {"mode":"copy"}: code

```
const version = someLongString
  .split('jest version =')
  .pop()
  .split(EOL)[0]
  .trim();

const component = find('.org-lclp-edit-copy-url-banner__link')[0]
  .getAttribute('href')
  .indexOf(this.landingPageLink);

```
