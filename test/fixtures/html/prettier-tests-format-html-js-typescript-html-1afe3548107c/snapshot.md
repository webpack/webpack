## tokenizes: tokens

```
attr[8,12|14,38|13,14|38,39]" open[0,40|1,7] text[40,530] close[530,539|532,538] text[539,540] attr[548,552|554,556|553,554|556,557]" open[540,558|541,547] text[558,1048] close[1048,1057|1050,1056] text[1057,1058] attr[1066,1070|1072,1075|1071,1072|1075,1076]" open[1058,1077|1059,1065] text[1077,2126] close[2126,2135|2128,2134] text[2135,2136] end=2136
```

## parses: tree

```
Document[0,2136]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,539] name="script" name[1,7] content[40,530] startTag[0,40] endTag[530,539]
        attributes: Attribute[8,39] name="type" value="application/x-typescript" name[8,12] value[14,38]
        childNodes: Text[40,530] value="\n  class Student {\n    fullName: string;\n    constructor(public firstName: string, public middleInitial: string, public lastName: string) {\n    this.fullName = firstName + \" \" + middleInitial + \" \" + lastName;\n  }\n  }\n\n  interface Person {\n    firstName: string;\n    lastName: string;\n  }\n\n  function greeter(person : Person) {\n    return \"Hello, \" + person.firstName + \" \" + person.lastName;\n  }\n\n  let user = new Student(\"Jane\", \"M.\", \"User\");\n\n  document.body.innerHTML = greeter(user);\n"
      childNodes[1]: Text[539,540] value="\n"
      childNodes[2]: Element[540,1057] name="script" name[541,547] content[558,1048] startTag[540,558] endTag[1048,1057]
        attributes: Attribute[548,557] name="lang" value="ts" name[548,552] value[554,556]
        childNodes: Text[558,1048] value="\n  class Student {\n    fullName: string;\n    constructor(public firstName: string, public middleInitial: string, public lastName: string) {\n    this.fullName = firstName + \" \" + middleInitial + \" \" + lastName;\n  }\n  }\n\n  interface Person {\n    firstName: string;\n    lastName: string;\n  }\n\n  function greeter(person : Person) {\n    return \"Hello, \" + person.firstName + \" \" + person.lastName;\n  }\n\n  let user = new Student(\"Jane\", \"M.\", \"User\");\n\n  document.body.innerHTML = greeter(user);\n"
      childNodes[3]: Text[1057,1058] value="\n"
      childNodes[4]: Element[1058,2135] name="script" name[1059,1065] content[1077,2126] startTag[1058,1077] endTag[2126,2135]
        attributes: Attribute[1066,1076] name="lang" value="tsx" name[1066,1070] value[1072,1075]
        childNodes: Text[1077,2126] value="\n  class CommentBox extends React.Component<{ url: string, pollInterval: number}, CommentData> {\n    constructor(){\n      super()\n      this.state = { data: [] };\n    }\n    fetchComments() {\n      $.ajax({\n        url: this.props.url,\n        dataType: 'json',\n        cache: false,\n        success: (data) => this.setState({ data: data }),\n        error: (xhr, status, err) => console.error(status, err)\n      })\n    }\n    componentDidMount() {\n      this.fetchComments();\n      setInterval(this.fetchComments.bind(this), this.props.pollInterval);\n    }\n    render() {\n      let handleCommentSubmit = (comment: { author: string, text: string }) => {\n        console.warn('comment submitted!', comment);\n        const updated = this.state.data.slice(0);\n        updated.push(comment);\n        this.setState({ data: updated });\n      }\n      return (\n        <div className=\"commentBox\">\n        <h1>Comments</h1>\n        <CommentList data={this.state.data}/>\n      <CommentForm onCommentSubmit={handleCommentSubmit} />\n      </div>\n    );\n    }\n  }\n"
      childNodes[5]: Text[2135,2136] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,40]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="application/x-typescript">
  class Student {
    fullName: string;
    constructor(public firstName: string, public middleInitial: string, public lastName: string) {
    this.fullName = firstName + " " + middleInitial + " " + lastName;
  }
  }

  interface Person {
    firstName: string;
    lastName: string;
  }

  function greeter(person : Person) {
    return "Hello, " + person.firstName + " " + person.lastName;
  }

  let user = new Student("Jane", "M.", "User");

  document.body.innerHTML = greeter(user);
</script>
<script lang="ts">
  class Student {
    fullName: string;
    constructor(public firstName: string, public middleInitial: string, public lastName: string) {
    this.fullName = firstName + " " + middleInitial + " " + lastName;
  }
  }

  interface Person {
    firstName: string;
    lastName: string;
  }

  function greeter(person : Person) {
    return "Hello, " + person.firstName + " " + person.lastName;
  }

  let user = new Student("Jane", "M.", "User");

  document.body.innerHTML = greeter(user);
</script>
<script lang="tsx">
  class CommentBox extends React.Component<{ url: string, pollInterval: number}, CommentData> {
    constructor(){
      super()
      this.state = { data: [] };
    }
    fetchComments() {
      $.ajax({
        url: this.props.url,
        dataType: 'json',
        cache: false,
        success: (data) => this.setState({ data: data }),
        error: (xhr, status, err) => console.error(status, err)
      })
    }
    componentDidMount() {
      this.fetchComments();
      setInterval(this.fetchComments.bind(this), this.props.pollInterval);
    }
    render() {
      let handleCommentSubmit = (comment: { author: string, text: string }) => {
        console.warn('comment submitted!', comment);
        const updated = this.state.data.slice(0);
        updated.push(comment);
        this.setState({ data: updated });
      }
      return (
        <div className="commentBox">
        <h1>Comments</h1>
        <CommentList data={this.state.data}/>
      <CommentForm onCommentSubmit={handleCommentSubmit} />
      </div>
    );
    }
  }
</script>

```

## prints {"mode":"minify"}: code

```
<script type=application/x-typescript>
  class Student {
    fullName: string;
    constructor(public firstName: string, public middleInitial: string, public lastName: string) {
    this.fullName = firstName + " " + middleInitial + " " + lastName;
  }
  }

  interface Person {
    firstName: string;
    lastName: string;
  }

  function greeter(person : Person) {
    return "Hello, " + person.firstName + " " + person.lastName;
  }

  let user = new Student("Jane", "M.", "User");

  document.body.innerHTML = greeter(user);
</script><script lang=ts>
  class Student {
    fullName: string;
    constructor(public firstName: string, public middleInitial: string, public lastName: string) {
    this.fullName = firstName + " " + middleInitial + " " + lastName;
  }
  }

  interface Person {
    firstName: string;
    lastName: string;
  }

  function greeter(person : Person) {
    return "Hello, " + person.firstName + " " + person.lastName;
  }

  let user = new Student("Jane", "M.", "User");

  document.body.innerHTML = greeter(user);
</script><script lang=tsx>
  class CommentBox extends React.Component<{ url: string, pollInterval: number}, CommentData> {
    constructor(){
      super()
      this.state = { data: [] };
    }
    fetchComments() {
      $.ajax({
        url: this.props.url,
        dataType: 'json',
        cache: false,
        success: (data) => this.setState({ data: data }),
        error: (xhr, status, err) => console.error(status, err)
      })
    }
    componentDidMount() {
      this.fetchComments();
      setInterval(this.fetchComments.bind(this), this.props.pollInterval);
    }
    render() {
      let handleCommentSubmit = (comment: { author: string, text: string }) => {
        console.warn('comment submitted!', comment);
        const updated = this.state.data.slice(0);
        updated.push(comment);
        this.setState({ data: updated });
      }
      return (
        <div className="commentBox">
        <h1>Comments</h1>
        <CommentList data={this.state.data}/>
      <CommentForm onCommentSubmit={handleCommentSubmit} />
      </div>
    );
    }
  }
</script>
```
