## tokenizes: tokens

```
function[0,8] name[9,26] ([26,27] name[30,33] ,[33,34] name[37,45] ,[45,46] name[49,62] ,[62,63] name[66,73] ,[73,74] name[77,81] ,[81,82] name[85,93] )[94,95] {[96,97] name[100,132] ([132,133] name[135,138] ,[138,139] name[142,150] ,[150,151] name[154,167] ,[167,168] name[171,178] ,[178,179] name[182,186] ,[186,187] name[190,198] )[198,199] ;[199,200] return[203,209] string[210,219|211,218]="nothing" ;[219,220] }[221,222] end=223
```

## parses: tree

```
Program[0,223] sourceType="module"
  body: FunctionDeclaration[0,222]
    id: Identifier[9,26] name="send_single_email"
    params[0]: Identifier[30,33] name="app"
    params[1]: Identifier[37,45] name="email_id"
    params[2]: Identifier[49,62] name="email_address"
    params[3]: Identifier[66,73] name="subject"
    params[4]: Identifier[77,81] name="html"
    params[5]: Identifier[85,93] name="reply_to"
    body: BlockStatement[96,222]
      body[0]: ExpressionStatement[100,200]
        expression: CallExpression[100,199]
          callee: Identifier[100,132] name="send_single_email_implementation"
          arguments[0]: Identifier[135,138] name="app"
          arguments[1]: Identifier[142,150] name="email_id"
          arguments[2]: Identifier[154,167] name="email_address"
          arguments[3]: Identifier[171,178] name="subject"
          arguments[4]: Identifier[182,186] name="html"
          arguments[5]: Identifier[190,198] name="reply_to"
      body[1]: ReturnStatement[203,220]
        argument: Literal[210,219] value="nothing" raw="\"nothing\""
```

## prints {"mode":"beautify"}: code

```
function send_single_email(
  app,
  email_id,
  email_address,
  subject,
  html,
  reply_to
) {
  send_single_email_implementation(
    app,
    email_id,
    email_address,
    subject,
    html,
    reply_to
  );
  return "nothing";
}
```

## prints {"mode":"minify"}: code

```
function send_single_email(app,email_id,email_address,subject,html,reply_to){send_single_email_implementation(app,email_id,email_address,subject,html,reply_to);return"nothing"}
```

## prints {"mode":"copy"}: code

```
function send_single_email(
  app,
  email_id,
  email_address,
  subject,
  html,
  reply_to
) {
  send_single_email_implementation(  app,
  email_id,
  email_address,
  subject,
  html,
  reply_to);
  return "nothing";
}

```
