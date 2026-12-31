// Copyright 2023 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     https://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// The function below is executed in the context of the inspected page.
/*global $0*/
const pageGetProperties = function () {
  const data = window.jQuery && $0 ? window.jQuery.data($0) : {};
  // Make a shallow copy with a null prototype, so that sidebar does not
  // expose prototype.
  const copy = Object.create(null);
  for (const property of Object.getOwnPropertyNames(data)) {
    copy[property] = data[property];
  }
  return copy;
};

chrome.devtools.panels.elements.createSidebarPane(
  'jQuery Properties',
  (sidebar) => {
    const updateElementProperties = () => {
      sidebar.setExpression(`(${pageGetProperties.toString()})()`);
    };
    updateElementProperties();
    chrome.devtools.panels.elements.onSelectionChanged.addListener(
      updateElementProperties
    );
  }
);
